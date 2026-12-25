---
type: method
interface: IModelView
member: TurnBy
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IModelView.TurnBy

Rotates the camera by the specified angles about the camera's x and y axes.

## Signature

```csharp
void TurnBy(System.Double XAngle, System.Double YAngle)
```

## Parameters

- `XAngle` (System.Double): Angle by which to rotate the camera about its x axis
- `YAngle` (System.Double): Angle by which to rotate the camera about its y axis

## Remarks

The model view must have an active camera.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IModelView.Camera`
