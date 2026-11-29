import strawberry from '../../assets/strawberry tab icon.svg'

export const Loader = () => {
  return (
    <div className='fixed inset-0 z-100 flex flex-col items-center justify-center gap-6 bg-primary'>
      <img src={strawberry} alt='loading' className='h-16 w-16 mr-5 animate-[bounce-smooth_1s_ease-in-out_infinite]' />
      <div className='h-2 w-30 overflow-hidden rounded-full bg-secondary'>
        <div className='h-full rounded-full bg-accent-two animate-[load_2s_linear_forwards]' />
      </div>
    </div>
  )
}