---
type: property
interface: IView
member: ModelToViewTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [drawings, ui]
readonly: false
---

# IView.ModelToViewTransform

Gets the math transform to go from model to drawing view space.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
MathTransform ModelToViewTransform {get; set;}
```

## Return Value

Math transform

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## Examples

- [Dimension Edge in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dimension_Edge_in_Drawing_Example_VB.htm)

## See Also

- `IView.GetViewXform`
- `IView.GetXform`
- `IView.IGetViewXform`
- `IView.IGetXform`
- `IView.ISetXform`
- `IView.SetXform`
