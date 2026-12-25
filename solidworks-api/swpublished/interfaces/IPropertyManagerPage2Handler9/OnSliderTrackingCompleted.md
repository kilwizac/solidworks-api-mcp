---
type: method
interface: IPropertyManagerPage2Handler9
member: OnSliderTrackingCompleted
returns: void
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnSliderTrackingCompleted

Called when a user finishes dragging a slider control on this PropertyManager page.

## Signature

```csharp
void OnSliderTrackingCompleted(System.Int32 Id, System.Double Value)
```

## Parameters

- `Id` (System.Int32): ID of the slider control
- `Value` (System.Double): Value indicating the new position of the slider

## Remarks

Although Value is declared as a double, the value of a slider is always a long. When this method is called, Value can be cast to a long.

If IPropertyManagerPageSlider::Style is set to swPropMgrPageSliderStyle_NotifyWhileTracking, then you can use:
- IPropertyManagerPage2Handler9::OnSliderTrackingCompleted to receive one notification when dragging of the slider is completed.

- IPropertyManagerPage2Handler9::OnSliderPositionChanged to receive notifications every time the position of the slider changes because the slider is being dragged.
  NOTE: This might result in numerous calls to the handler, which is fine if the add-in responds quickly to each call. However, if the add-in responds slowly, then a performance bottleneck might occur.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
