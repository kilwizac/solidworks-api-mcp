---
type: method
interface: IModelView
member: RotateAboutAxis
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IModelView.RotateAboutAxis

Rotates the model view about a point, by an angle in the specified direction.

## Signature

```csharp
void RotateAboutAxis(System.Double Angle, System.Double Ptx, System.Double Pty, System.Double Ptz, System.Double AxisVecX, System.Double AxisVecY, System.Double AxisVecZ)
```

## Parameters

- `Angle` (System.Double): Angle of rotation
- `Ptx` (System.Double): Center of rotation
- `Pty` (System.Double): Center of rotation
- `Ptz` (System.Double): Center of rotation
- `AxisVecX` (System.Double): Direction of axis of rotation
- `AxisVecY` (System.Double): Direction of axis of rotation
- `AxisVecZ` (System.Double): Direction of axis of rotation

## See Also

- `IModelView.RotateAboutCenter`
- `IModelView.RotateAboutPoint`
- `IModelView.StartDynamics`
