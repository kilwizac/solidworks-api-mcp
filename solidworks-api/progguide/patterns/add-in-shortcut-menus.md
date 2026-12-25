---
type: pattern
title: Add-ins: Shortcut Menus
categories: [documents]
---

# Add-ins: Shortcut Menus

To create and display a shortcut (pop-up) menu in a SOLIDWORKS add-in, create a SOLIDWORKS C++, VB.NET, or C# add-in project in Visual Studio and do the following:
1. In SwAddin.AddCommandManager():
   a. Add a menu and menu item to the SOLIDWORKS main menu by calling ISldWorks::AddMenu and ISldWorks::AddMenuItem4 (C++ add-ins only). When selected, the menu item will launch the shortcut menu.
   b. Add a third-party icon to a context-sensitive menu by calling IFrame::AddMenuPopupIcon (C++ add-ins) or IFrame::AddMenuPopupIcon2 (VB.NET or C# add-ins). When clicked, the icon will launch the shortcut menu.
   c. Create and register your shortcut menu by calling ISldWorks::RegisterThirdPartyPopupMenu.
   d. Call ISldWorks::AddItemToThirdPartyPopupMenu (C++ add-ins) or ISldWorks::AddItemToThirdPartyPopupMenu2 (VB.NET or C# add-ins) one or more times to create one or more menu items in the shortcut menu. Uniquely specify the item argument for each menu item, menu break, and separator bar in the menu. Do not specify the item argument for menu bar icons.
2. In the menu and toolbar callback region of SwAddin:
   a. Implement the callback and enable functions for each shortcut menu item and each menu bar icon that was created in step 1d. See Add-in Callback and Enable Methods.
   b. Implement the callback and enable functions for the menu item and third-party icon that were created in steps 1a and 1b. From the callback functions of the icon and menu item, call ISldWorks::ShowThirdPartyPopupMenu to display the shortcut menu at a specific location in the SOLIDWORKS graphics area. See Add-in Callback and Enable Methods.
3. Remove menu items from the shortcut menu at runtime by calling ISldWorks::RemoveItemFromThirdPartyPopupMenu from an event handler of the add-in.
4. In SwAddin.DisconnectFromSW():
   a. Call ISldWorks::RemoveMenu to remove the menu from the SOLIDWORKS main menu bar, if added in step 1a (C++ add-ins only).
   b. Call IFrame::RemoveMenuPopupIcon to remove the third-party icon from the context-sensitive menu, if added in step 1b.

To learn more about add-ins and their menu items and toolbars:
- Add-in Icons
- Add-in Toolbars
- Using SwAddin to Create a SOLIDWORKS Add-in
- SOLIDWORKS API Add-in Templates and Wizards

## See Also

- Add-ins: Callbacks
- Add-ins: Icons
- Add-ins: Toolbars
- Add-ins, Templates, and Wizards: SwAddin
- Add-in Templates and Wizards
