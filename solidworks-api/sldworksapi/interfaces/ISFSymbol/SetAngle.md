---
type: method
interface: ISFSymbol
member: SetAngle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# ISFSymbol.SetAngle

Sets the angle for this surface finish symbol.

## Signature

```csharp
System.Boolean SetAngle(System.Double Angle)
```

## Parameters

- `Angle` (System.Double): Angle in radians

## Return Value

True if the angle is set, false if it is not

## Remarks

This method automatically sets the orientation to swSFOrientation_UserDefined. See ISFSymbol::Orientation for details.

Use ISFSymbol::GetAngle to get the angle of the symbol.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
