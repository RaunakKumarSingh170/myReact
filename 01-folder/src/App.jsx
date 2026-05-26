const App = () => {
  return (
    <>
      <div id="dad">
        <h1>hi</h1>
        <h3>hello</h3>
      </div>
      <div id="uncle">
        <h2>how are you?</h2>
        <h1>i am fine</h1>
      </div>
    </>                                                 //these (<>&</>) symbols are used because react doesnt allow two div elements separately until i put them in either a div or a <></> symbol , this symbol is known as fragments.
  );
};

export default App;
