---
type: method
interface: IFlyoutGroup
member: AddContextMenuFlyout
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IFlyoutGroup.AddContextMenuFlyout

Adds this flyout to the context menus of the specified documents and selections.

## Signature

```csharp
System.Boolean AddContextMenuFlyout(System.Int32 DocumentType, System.Int32 SelectionType)
```

## Parameters

- `DocumentType` (System.Int32): Type of document as defined in swDocumentTypes_e
- `SelectionType` (System.Int32): Type of object as defined in swSelectType_e

## Return Value

True if successful, false if not

## Remarks

Call this method once for each set of DocumentType and SelectionType parameters.

Context-sensitive menus support only the standard flyout style (swCommandFlyoutStyle_e.swCommandFlyoutStyle_Simple), in which there is no immediate action on the main flyout button.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)
