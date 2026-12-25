---
type: method
interface: ISldWorks
member: ICreatePropertyManagerPage
returns: PropertyManagerPage2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.ICreatePropertyManagerPage

Creates a PropertyManager page.

## Signature

```csharp
PropertyManagerPage2 ICreatePropertyManagerPage(System.String Title, System.Int32 Options, System.Object Handler, ref System.Int32 Errors)
```

The help page gives `Errors` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Title` (System.String): Title of the page
- `Options` (System.Int32): Options as defined in swPropertyManagerPageOptions_e
- `Handler` (System.Object): Pointer to the event handler for this page (IPropertyManagerPage2Handler5)
- `Errors` (System.Int32): Status of the creation as defined in swPropertyManagerPageStatus_e

## Return Value

PropertyManager page

## Remarks

Specify the Locked option in the Options parameter when you create your PropertyManager page. It is important that when a handler (such as IPropertyManagerPage2Handler5::OnButtonPress or IPropertyManagerPage2Handler5::OnClose) is finished and control returns to SOLIDWORKS that the PropertyManager page is still there. If the PropertyManager page is not there, SOLIDWORKS might crash. Some methods try to close the PropertyManager page, but you can avoid this scenario by creating the PropertyManager page as Locked.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISldWorks.CreatePropertyManagerPage`
