---
type: method
interface: IPropertyManagerPage2
member: Close
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
---

# IPropertyManagerPage2.Close

Closes the current page in the PropertyManager.

## Signature

```csharp
void Close(System.Boolean Okay)
```

## Parameters

- `Okay` (System.Boolean): VARIANT_True or VARIANT_false

## Return Value

| When you call... | Then... |
|---|---|
| Close(VARIANT_True) | IPropertyManagerPage2Handler8::OnClose is called with argument swPropertyManagerPageClose_Okay, regardless of which buttons are displayed at the top of the page. |
| Close(VARIANT_false) | IPropertyManagerPage2Handler8::OnClose is called with argument swPropertyManagerPageClose_Cancel, regardless of which buttons are displayed at the top of the page. |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IPropertyManagerPage2.Show2`
- `IPropertyManagerPage2.AddControl`
- `IPropertyManagerPage2.AddGroupBox`
- `IPropertyManagerPage2.SetTitleBitmap2`
