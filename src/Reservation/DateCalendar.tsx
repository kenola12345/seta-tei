import { useEffect, useRef } from 'react';
import { DayPicker } from 'react-day-picker';
import type { DayButtonProps } from 'react-day-picker';
import { ja, enUS } from 'react-day-picker/locale';
import { FiCalendar, FiX } from 'react-icons/fi';
import 'react-day-picker/style.css';
import './styles/calendar.css';

/**
 * 選べる日をすべて Tab で順に移動できるようにした日付ボタン。
 * 標準は「1つだけ Tab で止まり、あとは矢印キーで移動」だが、Tab でも日付を移動したいため tabIndex を 0 にする。
 * 矢印キーでの移動(ライブラリ側のキー操作)は、modifiers.focused に合わせて focus() する処理を残してそのまま使える。
 */
const TabbableDayButton = (props: DayButtonProps) => {
  const { day, modifiers, tabIndex, ...buttonProps } = props;
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);
  return <button ref={ref} {...buttonProps} tabIndex={modifiers.disabled ? -1 : 0} />;
};

interface DateCalendarProps {
  id?: string;
  selected: Date | null;
  onSelect: (date: Date | null) => void;
  /** true を返す日だけ選択できる(休業日・ブロック日などは false) */
  isSelectable: (date: Date) => boolean;
  lang: string;
  placeholder: string;
  closeLabel: string;
  /** モーダル内の見出し(例: ご来店日) */
  title: string;
  /** モーダル内に表示する補足(休業日の案内など) */
  hint?: string;
}

/**
 * 予約日を選ぶ入力。クリックすると、カレンダーがモーダルで開く。
 * ネイティブの <dialog> を使うため、フォーカスの閉じ込め・Esc で閉じる・背景のクリックで閉じる、が標準で効く。
 */
const DateCalendar = ({ id, selected, onSelect, isSelectable, lang, placeholder, closeLabel, title, hint }: DateCalendarProps) => {
  const isJa = lang === 'ja';
  const dialogRef = useRef<HTMLDialogElement>(null);
  const today = new Date();
  const startMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const endMonth = new Date(today.getFullYear(), today.getMonth() + 12, 1);

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    // 開いたら、選択中の日 → 今日 → 最初の選べる日 の順でフォーカスし、すぐ矢印キー/Tab で動かせるようにする
    requestAnimationFrame(() => {
      const target =
        dialog.querySelector<HTMLButtonElement>('.rdp-selected button') ||
        dialog.querySelector<HTMLButtonElement>('.rdp-today:not(.rdp-disabled) button') ||
        dialog.querySelector<HTMLButtonElement>('.rdp-day:not(.rdp-disabled):not(.rdp-outside) button');
      target?.focus();
    });
  };
  const close = () => dialogRef.current?.close();

  const label = selected
    // 日本語の表記は「2026/12/11(金)」となるため、数字と ( の間にスペースを入れて「2026/12/11 (金)」にする
    ? selected
        .toLocaleDateString(isJa ? 'ja-JP' : 'en-US', { year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short' })
        .replace(/(\d)\(/, '$1 (')
    : placeholder;

  return (
    <>
      <button
        type='button'
        id={id}
        onClick={open}
        aria-haspopup='dialog'
        className={'w-[11rem] border px-2 py-2 flex items-center justify-between gap-2 text-left bg-white hover:bg-gray-50 duration-200 ' + (selected ? '' : 'text-gray-400')}
      >
        <span className='truncate'>{label}</span>
        <FiCalendar aria-hidden='true' className='shrink-0 text-black' />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title}
        // 背景(::backdrop)をクリックしたときだけ閉じる
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
        className='setatei-dialog p-0 bg-white shadow-2xl max-w-[95vw] max-h-[95vh] overflow-auto'
      >
        <div className='setatei-calendar p-4 md:p-6'>
          <div className='flex items-center justify-between mb-2'>
            <p className='font-bold tracking-wider'>{title}</p>
            <button type='button' onClick={close} aria-label={closeLabel} className='p-2 -mr-2 text-[20px] hover:opacity-60 duration-200'>
              <FiX aria-hidden='true' />
            </button>
          </div>
          <DayPicker
            mode='single'
            selected={selected ?? undefined}
            onSelect={(date) => {
              onSelect(date ?? null);
              // 日付を選んだらモーダルを閉じる
              if (date) close();
            }}
            disabled={(date) => !isSelectable(date)}
            locale={isJa ? ja : enUS}
            startMonth={startMonth}
            endMonth={endMonth}
            weekStartsOn={0}
            components={{ DayButton: TabbableDayButton }}
            labels={isJa ? { labelPrevious: () => '前の月', labelNext: () => '次の月' } : undefined}
          />
          {hint && <p className='text-sm text-gray-600 mt-2 max-w-[19rem]'>{hint}</p>}
        </div>
      </dialog>
    </>
  );
};

export default DateCalendar;
