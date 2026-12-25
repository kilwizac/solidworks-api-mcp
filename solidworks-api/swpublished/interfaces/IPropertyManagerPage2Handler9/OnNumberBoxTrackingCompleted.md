---
type: method
interface: IPropertyManagerPage2Handler9
member: OnNumberBoxTrackingCompleted
returns: void
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnNumberBoxTrackingCompleted

Called when a user finishes changing the value in the number box on a PropertyManager page.

## Signature

```csharp
void OnNumberBoxTrackingCompleted(System.Int32 Id, System.Double Value)
```

## Parameters

- `Id` (System.Int32): ID of the number box
- `Value` (System.Double): Value in the number box

## Remarks

This method receives a notification when dragging or spinning of the slider is completed.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)

## See Also

- `IPropertyManagerPage2Handler9.OnNumberboxChanged`
