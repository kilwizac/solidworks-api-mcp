---
type: method
interface: ISldWorks
member: AddMenuPopupItem2
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [core, documents, ui]
---

# ISldWorks.AddMenuPopupItem2

Obsolete. Superseded by ISldWorks::AddMenuPopupItem3 and ISldWorks::AddMenuPopupItem4.

## Signature

```csharp
System.Boolean AddMenuPopupItem2(System.Int32 DocumentType, System.Int32 Cookie, System.Int32 SelectType, System.String PopupItemName, System.String MenuCallback, System.String MenuEnableMethod, System.String HintString, System.String CustomNames)
```

## Parameters

- `DocumentType` (System.Int32): Document type as defined by swDocumentTypes_e
- `Cookie` (System.Int32): Cookie specified as defined in ISwAddin::ConnectToSW
- `SelectType` (System.Int32): Selection type as defined in swSelectType_e
- `PopupItemName` (System.String): Description displayed on the shortcut menu
- `MenuCallback` (System.String): Function to be called when the user clicks your menu item (see description in ISldWorks::AddMenuItem3)
- `MenuEnableMethod` (System.String):

  Optional function that controls the state of the menu item

  If specified:
  - SOLIDWORKS calls this function before displaying the menu
  - Display of the menu item is controlled by the return value of MenuEnableMethod

  | If your method returns... | Then SOLIDWORKS... |
  |---|---|
  | 0 | Deselects and disables the menu item. |
  | 1 | Deselects and enables the menu item (this is the default menu state if no update function is specified) |
  | 2 | Selects and disables the menu item |
  | 3 | Selects and enables the menu item |
  | 4 | Hides the menu item |
- `HintString` (System.String): Text to show in the SOLIDWORKS status bar when the user moves their mouse over this menu item; if you specify a HintString, it must be preceded by a comma
- `CustomNames` (System.String): Semi-colon separated list of the names of the custom feature types; this argument is applicable only if SelectType is a custom feature type (like swSelATTRIBUTES); in the case of swSelATTRIBUTES, set this field to the name of the attribute definition

## Return Value

True if the item was added, false if not

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISldWorks.AddMenu`
- `ISldWorks.AddToolbar4`
- `ISldWorks.AddToolbarCommand2`
- `ISldWorks.RemoveFromMenu`
- `ISldWorks.RemoveFromPopupMenu`
- `ISldWorks.RemoveMenu`
- `ISldWorks.RemoveMenuPopupItem2`
