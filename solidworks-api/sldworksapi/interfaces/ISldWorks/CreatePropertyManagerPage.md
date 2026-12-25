---
type: method
interface: ISldWorks
member: CreatePropertyManagerPage
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.CreatePropertyManagerPage

Creates a PropertyManager page.

## Signature

```csharp
System.Object CreatePropertyManagerPage(System.String Title, System.Int32 Options, System.Object Handler, out System.Int32 Errors)
```

## Parameters

- `Title` (System.String): Title of the page
- `Options` (System.Int32): Options as defined in swPropertyManagerPageOptions_e
- `Handler` (System.Object): Pointer to the event handler for this page (IPropertyManagerPage2Handler5)
- `Errors` (System.Int32): Status of the creation as defined in swPropertyManagerPageStatus_e

## Return Value

PropertyManager page

## Remarks

Specify swPropertyManagerPageOptions_e.swPropertyManagerOptions_LockedPage in the Options parameter when you create your PropertyManager page. It is important that when a handler (such as IPropertyManagerPage2Handler5::OnButtonPress or IPropertyManagerPage2Handler5::OnClose) is finished and control returns to SOLIDWORKS that the PropertyManager page is still there. If the PropertyManager page is not there, SOLIDWORKS might crash. Some methods try to close the PropertyManager page, but you can avoid this scenario by creating the PropertyManager page as Locked.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IPropertyManagerPage2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPage2.html)
- [Cut Body In Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)
- [Create PropertyManager Page (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_PropertyManager_Page_Example_VB.htm)

## See Also

- `ISldWorks.ICreatePropertyManagerPage`
