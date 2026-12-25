---
type: property
interface: IPMIGtolData
member: LeaderModifier
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolData.LeaderModifier

Gets the leader modifier of this PMI Gtol.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 LeaderModifier {get; set;}
```

## Return Value

Leader modifier as defined in swPMILeaderModifier_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
