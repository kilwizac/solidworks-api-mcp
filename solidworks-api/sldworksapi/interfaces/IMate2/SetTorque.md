---
type: method
interface: IMate2
member: SetTorque
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# IMate2.SetTorque

Sets the angle and the axis of the torque to apply to this mate.

## Signature

```csharp
System.Boolean SetTorque(System.Double Angle, MathVector Axis)
```

## Parameters

- `Angle` (System.Double): Angle
- `Axis` (MathVector): Axis

## Return Value

True if the operation succeeds, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IMate2.GetTorque`
- `IMate2.GetForce`
- `IMate2.SetForce`
