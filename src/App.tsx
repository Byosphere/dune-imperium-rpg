import { Button, Layout, LayoutContent, Text, Theme } from "@astryxdesign/core";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";

function App() {
  return (
    <Theme theme={neutralTheme}>
      <Layout
        content={
          <LayoutContent>
            <Text type="large">Dune Imperium</Text>
            <Text type="body">
              Astrax design system is now installed and active in this app.
            </Text>
            <Button label="Get started" />
          </LayoutContent>
        }
      />
    </Theme>
  );
}

export default App;
