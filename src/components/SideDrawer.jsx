import React from 'react';
import {
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
} from "@chakra-ui/core";

const SideDrawer = ({isOpen,onClose}) => {
  const [placement, setPlacement] = React.useState("right");
  const handlePlacementChange = event => setPlacement(event.target.value);

  return (
    <>
      <RadioGroup
        isInline
        spacing={5}
        defaultValue={placement}
        onChange={handlePlacementChange}
        mb={6}
      >
        <Radio value="top">Top</Radio>
        <Radio value="right">Right</Radio>
        <Radio value="bottom">Bottom</Radio>
        <Radio value="left">Left</Radio>
      </RadioGroup>
     
      <Drawer placement={left} onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerBody>
            <Sidenav />
            
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
}

export default SideDrawer