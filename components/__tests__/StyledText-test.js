import * as React from "react";
import renderer from "react-test-renderer";

import { HelveticaText } from "../StyledText";

it(`renders correctly`, () => {
  const tree = renderer
    .create(<HelveticaText>Snapshot test!</HelveticaText>)
    .toJSON();

  expect(tree).toMatchSnapshot();
});
