describe.skip('Test suite description', () => {
    before(() => {
        console.log("Runs once before the first test in this block");
    });
    after(() => {
        console.log("Runs once after the first test in this block");
    });

    beforeEach(() => {
        console.log("Runs once before each test in this block");
    });
    afterEach(() => {
        console.log("Runs once after each test in this block");
    });

    it('Individual test description 1', () => {
        console.log("Excecute code: Individual test 1");
    })
    it('Individual test description 2', () => {
        console.log("Excecute code: Individual test 2");

    })
})          