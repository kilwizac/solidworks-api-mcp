---
type: property
interface: IPMIGtolData
member: LeaderLocation
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolData.LeaderLocation

Gets the leader location of this PMI Gtol.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 LeaderLocation {get; set;}
```

## Return Value

Leader location as defined in swPMILeaderLocation_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
