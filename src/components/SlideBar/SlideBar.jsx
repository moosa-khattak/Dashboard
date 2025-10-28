import React from 'react'
import AccountToggle from './AccountToggle'
import SearchBar from './SearchBar'
import RouteSelect from './RouteSelect'
import Plan from './plan'

const SlideBar = () => {
  return (
    <div>
      <div className="sticky top-4 overflow-y-auto h-[calc(100vh-32px-48px)] ">
        {/* Todo : main side Bar Contant  */}
        <AccountToggle />
        <SearchBar />
        <RouteSelect />
      </div>
      {/* todo: plan tggle  */}

      <Plan />
    </div>
  );
}

export default SlideBar
