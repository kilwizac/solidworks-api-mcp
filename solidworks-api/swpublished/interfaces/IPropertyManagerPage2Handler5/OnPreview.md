---
type: method
interface: IPropertyManagerPage2Handler5
member: OnPreview
returns: System.Boolean
docset: swpublished
deprecated: true
since_version: 2008 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler5.OnPreview

Obsoleted. Superseded by IPropertyManagerPage2Handler6::OnPreview.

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

SOLIDWORKS 2008 FCS, Revision Number 16.0
