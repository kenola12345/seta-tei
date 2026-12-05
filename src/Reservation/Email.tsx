import { useTranslation } from 'react-i18next';
import React, { useMemo, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './styles/hover.css';
import DateCalendar from './DateCalendar';

import { BiLoaderAlt } from 'react-icons/bi'
import { FiChevronDown } from 'react-icons/fi'
import { BlockedDate, BLOCKED_RANGES } from '../Data/blockedDates';
import { useBlockedDates } from '../lib/useBlockedDates';

// 営業時間ごとの予約枠(ラスト入店 13:30 / 19:30、30分刻み)
const LUNCH_SLOTS = ['11:30', '12:00', '12:30', '13:00', '13:30'];
const DINNER_SLOTS = ['17:30', '18:00', '18:30', '19:00', '19:30'];

const Email: React.FC = () => {
    const { t , i18n} = useTranslation();
    const form = useRef<HTMLFormElement | null>(null);
    const [sent, setSent] = useState<string>("notSent")
    const [name, setName] = useState<string>("")
    const [error, setError] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    // 日付 → 時間 の2ステップで選ぶ(初期値は空)
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [time, setTime] = useState<string>("");
    const [dateError, setDateError] = useState<boolean>(false)
    const [tel, setTel] = useState<string>("")
    const [num, setNum] = useState<string>("")
    const [parking, setParking] = useState<string>("")
    const [menu, setMenu] = useState<string>("")
    const [other, setOther] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(false)

    // 予約ブロック日は Supabase から取得（管理画面 /admin で編集）。
    // 取得できない場合は Data/blockedDates.ts の既定値にフォールバックする。
    const { blockedDates } = useBlockedDates();

    // lunch / dinner は「営業する = true」。両方 false なら終日ブロック。
    const { fullyBlockedDates, specialDates } = useMemo(() => {
      const full: BlockedDate[] = [];
      const special: BlockedDate[] = [];
      blockedDates.forEach((date) => {
        if (!date.lunch && !date.dinner) {
          full.push(date);
        } else {
          special.push(date);
        }
      });
      return { fullyBlockedDates: full, specialDates: special };
    }, [blockedDates]);

    // 期間でブロックする日程
    const blockedRanges = BLOCKED_RANGES;

    function matchesDate(date: Date, target: { year: number; month: number; day: number }) {
        return (
          date.getFullYear() === target.year &&
          date.getMonth() === target.month - 1 &&
          date.getDate() === target.day
        );
      }
      
      function isInBlockedRange(date: Date) {
        return blockedRanges.some(r => date >= r.start && date <= r.end);
      }
      
      function getSpecialDateRule(date: Date) {
        return specialDates.find(d => matchesDate(date, d));
      }
      
    // 選択した日に予約できる枠(ランチ/ディナー)を返す。
    // 特別日 → その設定、それ以外は 月・火 がランチのみ、他は両方(従来の filterPassedTime と同じルール)
    const getAvailableMeals = (date: Date | null): { lunch: boolean; dinner: boolean } => {
        if (!date) return { lunch: false, dinner: false };
        const rule = getSpecialDateRule(date);
        if (rule) return { lunch: rule.lunch, dinner: rule.dinner };
        if (date.getDay() === 1 || date.getDay() === 2) return { lunch: true, dinner: false };
        return { lunch: true, dinner: true };
    };
    const availableMeals = getAvailableMeals(startDate);

    const handleDateChange = (date: Date | null) => {
        setStartDate(date);
        setDateError(false);
        // 日付を変えて、選んでいた時間が使えなくなった場合は選び直してもらう
        const m = getAvailableMeals(date);
        const next = [...(m.lunch ? LUNCH_SLOTS : []), ...(m.dinner ? DINNER_SLOTS : [])];
        if (!next.includes(time)) setTime("");
    };
    // メール送信用の値。従来の DatePicker と同じ「yyyy/MM/dd HH:mm」形式で渡す
    const pad = (n: number) => String(n).padStart(2, '0');
    const dateTimeValue = startDate && time
        ? `${startDate.getFullYear()}/${pad(startDate.getMonth() + 1)}/${pad(startDate.getDate())} ${time}`
        : '';

const isOff = (date: Date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = today.getFullYear();
  const exclusionStart = new Date(year, 11, 27); // Dec 27
  const exclusionEnd = new Date(year + 1, 0, 5); // Jan 5

  const isDecember24 =
    date.getFullYear() === year &&
    date.getMonth() === 11 &&
    date.getDate() === 24;

  const isDecember25 =
    date.getFullYear() === year &&
    date.getMonth() === 11 &&
    date.getDate() === 25;

  // Check if date is fully blocked
  if (fullyBlockedDates.some(d => matchesDate(date, d)) || isInBlockedRange(date)) {
    return false;
  }

  return (
    date >= today &&

    // ❗ Allow Dec 24 & 25 even if they are Wed/Thu
    (!(date.getDay() === 3 || date.getDay() === 4) || isDecember24 || isDecember25) &&

    // Same override for exclusion range
    (!(date >= exclusionStart && date <= exclusionEnd) || isDecember24 || isDecember25)
  );
};


    
    
    
  
    const catchName = (e : React.ChangeEvent<HTMLInputElement>)=>{
        setName(e.target.value)
      }
    const catchEmail = (e : React.ChangeEvent<HTMLInputElement>)=>{
        setEmail(e.target.value)
      }
      const catchTel = (e : React.ChangeEvent<HTMLInputElement>)=>{
        setTel(e.target.value)
      }
    const catchNum = (e : React.ChangeEvent<HTMLInputElement>)=>{
        setNum(e.target.value)
      }
      const catchParking = (e : React.ChangeEvent<HTMLInputElement>)=>{
        setParking(e.target.value)
      }
    const catchMenu = (e : React.ChangeEvent<HTMLTextAreaElement>)=>{
        setMenu(e.target.value)
      }
      const catchOther = (e : React.ChangeEvent<HTMLTextAreaElement>)=>{
        setOther(e.target.value)
      }


    const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // カレンダーは標準の必須チェックが効かないため、日付が未選択ならここで止める
        if (!startDate) {
            setDateError(true);
            document.getElementById('reserve-date-label')?.scrollIntoView({ block: 'center' });
            return;
        }
        setLoading(true);
            if (form.current) {
            console.log(form.current)
            emailjs
                .sendForm('service_iw4ecbq', 'template_n4pbk3q', form.current, process.env.REACT_APP_EMAIL_CODE)
                .then(
                    () => {
                        setSent('sent')
                        setLoading(false);
                    },
                    (error) => {
                        setSent('error');
                        console.log(error);
                        setLoading(false);
                    }
                );
        }
    };
    const classes = {
        label :'text-s block mb-2',
    }

    return (
        
        <form className='flex flex-col w-full gap-5' ref={form} onSubmit={sendEmail}>
            <h3 className='text-[23px] italic tracking-[2px]'>
                Online Reservation
            </h3>
            <div className='w-full'>
                <label className={classes.label}>{t('homePage.form.name.name')}</label>
                <input required onChange={catchName} className='w-full border block px-2 py-2' type="text" placeholder={t('homePage.form.name.placeholder') + ''} name="name" />
                {error=='name'&&<p className='text-sm text-pink-700'>
                    {t('homePage.form.reserveBtn')}
                </p>}
            </div>
            <div>
                <label className={classes.label}>{t('homePage.form.email.name')}</label>
                <input required onChange={catchEmail} className='w-full block border px-2 py-2' type="email" placeholder={t('homePage.form.email.placeholder') + ''}  name="email" />
            </div>
            <div className='flex gap-5 flex-wrap'>
                <div>
                    <label className={classes.label}>{t('homePage.form.tel.name')}</label>
                    <input onChange={catchTel} className='w-full block border px-2 py-2' type="tel" placeholder={t('homePage.form.tel.placeholder') + ''}  name="tel" />
                </div>
                <div>
                    <label  className={classes.label}>{t('homePage.form.num.name')} </label>
                    <input required onChange={catchNum} className='max-w-20 block border px-2 py-2'  type="number" placeholder='2' name="num" />
                 </div>
                {/* 2択のため、ドロップダウンではなくラジオ式のトグルにする。選択中は ✓ と塗りつぶしで一目で分かるようにする */}
                <fieldset>
                    <legend className={classes.label}>{t('homePage.form.parking.name')}</legend>
                    <div className='flex'>
                        {[
                            { value: '無し', label: t('homePage.form.parking.option1') },
                            { value: '有り', label: t('homePage.form.parking.option2') },
                        ].map((opt, i) => {
                            const checked = (parking || '無し') === opt.value
                            return (
                                <label key={opt.value} className='relative cursor-pointer w-[5.5rem]'>
                                    <input
                                        type='radio'
                                        name='parking'
                                        value={opt.value}
                                        checked={checked}
                                        onChange={catchParking}
                                        className='peer sr-only'
                                    />
                                    <span className={'relative flex items-center justify-center border py-2 select-none duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-950 ' + (i === 0 ? '' : 'border-l-0 ') + (checked ? 'bg-blue-950 text-white border-blue-950' : 'text-gray-400 hover:bg-gray-50')}>
                                        {checked && <span aria-hidden='true' className='absolute left-3'>✓</span>}
                                        {opt.label}
                                    </span>
                                </label>
                            )
                        })}
                    </div>
                </fieldset>
            </div>
           
            {/* ご来店日時: 日付 → 時間 の2ステップ */}
            <fieldset className='flex flex-col gap-3'>
                <legend className='text-s block mb-2'>{t('homePage.form.time.name')}</legend>
                <div className='flex gap-x-8 gap-y-5 flex-wrap'>
                    <div>
                        <label htmlFor='reserve-date' id='reserve-date-label' className='block text-sm mb-2'>{t('homePage.form.time.step1')}</label>
                        <DateCalendar
                            id='reserve-date'
                            selected={startDate}
                            onSelect={handleDateChange}
                            isSelectable={isOff}
                            lang={i18n.language}
                            placeholder={t('homePage.form.time.datePlaceholder') + ''}
                            closeLabel={t('homePage.form.time.close') + ''}
                            title={t('homePage.form.time.step1').replace(/^[①1]\.?\s*/, '')}
                            hint={t('homePage.form.time.dateHint') + ''}
                        />
                        {dateError && !startDate && <p className='text-sm text-pink-700'>{t('homePage.form.time.dateRequired')}</p>}
                    </div>
                    <div>
                        <label htmlFor='reserve-time' className='block text-sm mb-2'>{t('homePage.form.time.step2')}</label>
                        {/* 標準の矢印は右余白を調整できないため、appearance-none + 自前の矢印にする */}
                        <div className='relative w-[11rem]'>
                            <select
                                id='reserve-time'
                                required
                                disabled={!startDate}
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                className='appearance-none border pl-2 pr-9 py-2 block w-[11rem] bg-white rounded-none disabled:text-gray-400 disabled:bg-gray-50'
                            >
                                <option value=''>{startDate ? t('homePage.form.time.timePlaceholder') : t('homePage.form.time.pickDateFirst')}</option>
                                {/* ランチ / ディナーの見出しで区切る(その日営業する側だけ表示) */}
                                {availableMeals.lunch && (
                                    <optgroup label={t('homePage.form.time.lunch') + ''}>
                                        {LUNCH_SLOTS.map((slot) => (
                                            <option key={slot} value={slot}>{slot}</option>
                                        ))}
                                    </optgroup>
                                )}
                                {availableMeals.dinner && (
                                    <optgroup label={t('homePage.form.time.dinner') + ''}>
                                        {DINNER_SLOTS.map((slot) => (
                                            <option key={slot} value={slot}>{slot}</option>
                                        ))}
                                    </optgroup>
                                )}
                            </select>
                            <FiChevronDown aria-hidden='true' className={'pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ' + (startDate ? 'text-black' : 'text-gray-400')} />
                        </div>
                    </div>
                </div>
                {/* メール送信用: 従来の DatePicker と同じ name='date' / yyyy/MM/dd HH:mm 形式 */}
                <input type='hidden' name='date' value={dateTimeValue} />
                <p className='text-sm text-gray-600'>{t('homePage.form.time.dateHint')}</p>
            </fieldset>

            <div>
                <label className={classes.label}>{t('homePage.form.menu.name')}</label>
                <textarea onChange={catchMenu} className='border px-2 py-2 block w-full min-h-10' placeholder={t('homePage.form.menu.placeholder') + ''} name="menu" />
            </div>
            <div>
                <label className={classes.label}>{t('homePage.form.other.name')}</label>
                <textarea onChange={catchOther} placeholder={t('homePage.form.other.placeholder') + ''} className='border px-2 py-2 block w-full' name="other" />
            </div>
            
            <button className={'w-full flex gap-2 items-center text-lg justify-center bg-blue-950 text-white py-3 hover:opacity-60 duration-300' + (loading?' pointer-events-none':'')}>
            {loading ? (<BiLoaderAlt className='animate-spin' />) : t('homePage.form.reserveBtn')}
            </button>
            <p className='text-sm'>
            {t('homePage.form.reserveNotice')}<br/>{t('homePage.form.reserveNotice2')}<br/>
            {i18n.language === "ja" ? (
  <>※当店からのメール（<a className='underline' href="mailto:setatei0077@gmail.com">setatei0077@gmail.com</a>）が迷惑メールや着信拒否などにならないような設定をお願い致します。</>
) : (
  <>*Please set up your email settings so that emails from our restaurant( <a className='underline' href="mailto:setatei0077@gmail.com">setatei0077@gmail.com</a>) are not blocked as spam or rejected.</>
)}<br/>{t('homePage.form.reserveNotice3')}
            </p>
            {(sent != 'notSent')&&
            <p className='text-red-800 text-center'>
            {sent=='sent'? t('homePage.form.sentMessage'):t('homePage.form.errorMessage') }
            </p>
            }
        </form>
    );
};

export default Email;
