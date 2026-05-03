import CalendarSatuCustom from '@/components/custom/calendar-satu-custom';
import TopbarCustom from '@/components/custom/topbar-custom';

export default function Welcome() {
    return (
        <div className={'flex flex-col gap-10 p-10'}>
            <TopbarCustom />
            <CalendarSatuCustom />
        </div>
    );
}
