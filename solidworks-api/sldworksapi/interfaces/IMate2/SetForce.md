---
type: method
interface: IMate2
member: SetForce
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# IMate2.SetForce

Sets the magnitude and direction of the force to apply to this mate.

## Signature

```csharp
System.Boolean SetForce(System.Double Magnitude, MathVector Direction)
```

## Parameters

- `Magnitude` (System.Double): Magnitude
- `Direction` (MathVector): Direction

## Return Value

True if the operation succeeds, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IMate2.GetForce`
- `IMate2.GetTorque`
- `IMate2.SetTorque`
