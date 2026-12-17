function NoData({message = "No report to be fetched"})
{
    return(
      <>
        <div className="box-no-data">
          <h1>{message}</h1>
        </div>
      </>  
    );
}

export default NoData;