function Tab() {
  return (
    <div className="flex flex-col gap-5">
      <h5 className="text-red-600 font-bold">Tabs</h5>

      <div className="flex flex-col gap-2 cursor-pointer">
        <div className="flex gap-4">
          <img className="w-6" src="/public/imgs/homeLogo.png" />
          <h4 className="font-bold text-white">HOME</h4>
        </div>

        <div className="flex gap-4">
          <img className="w-6" src="/public/imgs/search.png" />
          <h4 className="font-bold text-white">SHOWSE</h4>
        </div>
        <div className="flex gap-4">
          <img className="w-6" src="/public/imgs/radio2.png" />
          <h4 className="font-bold text-white">RADIO</h4>
        </div>
      </div>

      <h5 className="text-red-600 font-bold">Your Activety</h5>

      <div className="flex flex-col gap-2 cursor-pointer">
        <div className="flex gap-4">
          <img className="w-6" src="/public/imgs/ghadi.png" />
          <h4 className="font-bold text-white">RESENTLY PLAYD</h4>
        </div>

        <div className="flex gap-4">
          <img className="w-6" src="/public/imgs/like.png" />
          <h4 className="font-bold text-white">FAVORITE SONGS</h4>
        </div>
        <div className="flex gap-4">
          <img className="w-6" src="/public/imgs/manLogo1.png" />
          <h4 className="font-bold text-white">ARTIST</h4>
        </div>
        <div className="flex gap-4">
          <img className="w-6" src="/public/imgs/album.png" />
          <h4 className="font-bold text-white">ALBYMS</h4>
        </div>
      </div>
    </div>
  );
}

export default Tab;
