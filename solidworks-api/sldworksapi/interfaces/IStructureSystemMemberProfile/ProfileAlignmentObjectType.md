---
type: property
interface: IStructureSystemMemberProfile
member: ProfileAlignmentObjectType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: true
---

# IStructureSystemMemberProfile.ProfileAlignmentObjectType

Gets the type of profile alignment entity.

## Signature

```csharp
System.Int32 ProfileAlignmentObjectType {get;}
```

## Return Value

Profile alignment object type as defined by swSelectType_e:
- swSelDATUMPLANES
- swSelDATUMAXES
- swSelDATUMLINES
- swSelFACES
- swSelEDGES
- swSelSKETCHSEGS
- swSelSURFACEBODIES

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
