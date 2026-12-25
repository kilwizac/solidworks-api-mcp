---
type: property
interface: IPMIGtolData
member: LeaderType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIGtolData.LeaderType

Gets the leader type of this PMI Gtol.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 LeaderType {get; set;}
```

## Return Value

Leader type as defined in swPMILeaderType_e

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
