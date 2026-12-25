---
type: property
interface: IStructureSystemMemberProfile
member: PiercePointSelectionObject
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features, selections]
readonly: false
---

# IStructureSystemMemberProfile.PiercePointSelectionObject

Gets and sets the selected pierce point object for the sketch of this member profile.

## Signature

```csharp
System.Object PiercePointSelectionObject {get; set;}
```

## Return Value

ISketchPoint

## Remarks

This property is valid only if IStructureSystemMemberProfile::ProfilePiercePointType is set to swStructureProfilePiercePointType_e.Selection.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
