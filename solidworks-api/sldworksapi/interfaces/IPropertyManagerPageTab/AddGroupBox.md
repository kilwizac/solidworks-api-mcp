---
type: method
interface: IPropertyManagerPageTab
member: AddGroupBox
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IPropertyManagerPageTab.AddGroupBox

Adds a group box to this tab on a PropertyManager page.

## Signature

```csharp
System.Object AddGroupBox(System.Int32 ID, System.String Caption, System.Int32 Options)
```

## Parameters

- `ID` (System.Int32): Resource ID of the group box
- `Caption` (System.String): Title of the group box
- `Options` (System.Int32): Options as defined in swAddGroupBoxOptions_e

## Return Value

Newly created PropertyManager Page group box

## Remarks

You can only use this method to set properties on the PropertyManager page before it is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IPropertyManagerPage2::Close.

To change the title of an existing group box, use IPropertyManagerPageTab::Caption.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [IPropertyManagerPage2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPage2.html)

## See Also

- `IPropertyManagerPageTab.IAddGroupBox`
