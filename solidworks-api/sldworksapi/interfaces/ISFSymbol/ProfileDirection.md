---
type: property
interface: ISFSymbol
member: ProfileDirection
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2025 SP3
categories: [dimensions]
readonly: false
---

# ISFSymbol.ProfileDirection

Gets or sets the profile direction of this surface finish symbol.

## Signature

```csharp
System.Int32 ProfileDirection {get; set;}
```

## Return Value

Profile direction as defined by swSFProfileDirection_e

## Remarks

If this property sets swSFProfileDirection_e.swSFProfileDirectionDefinedAngle, then use ISFSymbol::ProfileAngle to specify the angle.

## Availability

SOLIDWORKS 2025 SP03, Revision Number 33.3
