---
type: method
interface: IPropertyManagerPage2Handler9
member: OnPreview
returns: System.Boolean
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnPreview

Called when a user clicks the Preview button on a PropertyManager page.

## Signature

```csharp
System.Boolean OnPreview()
```

## Return Value

True if the operations specified by your add-in executes, false if not (see Remarks)

## Remarks

To show a Preview button on a PropertyManager page, include swPropertyManagerOptions_PreviewButton in the Options argument of ISldWorks::CreatePropertyManagerPage or ISldWorks::ICreatePropertyManagerPage.

You can do whatever you want in response to the Preview button being clicked. Your add-in is responsible for preview handling, including keeping track of the state of the Preview button. Your add-in controls what happens when the Preview button is clicked; SOLIDWORKS takes not action when the Preview button is clicked. SOLIDWORKS ignores the return value because by the time the callback handler is called, the button has already changed.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
