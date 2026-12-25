---
type: method
interface: IMate2
member: GetTorque
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# IMate2.GetTorque

Gets the angle and the axis of the torque applied to this mate.

## Signature

```csharp
MathVector GetTorque(out System.Double Angle)
```

## Parameters

- `Angle` (System.Double): Angle

## Return Value

Axis

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IMate2.SetTorque`
- `IMate2.GetForce`
- `IMate2.SetForce`
