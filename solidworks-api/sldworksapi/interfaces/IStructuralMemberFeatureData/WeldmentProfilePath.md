---
type: property
interface: IStructuralMemberFeatureData
member: WeldmentProfilePath
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IStructuralMemberFeatureData.WeldmentProfilePath

Gets or sets the path for the profile for this structural member.

## Signature

```csharp
System.String WeldmentProfilePath {get; set;}
```

## Return Value

Full path and filename for the profile (see Remarks)

## Remarks

Weldment profiles are located in install_dir/lang/lang/weldment profiles subfolders and are named filename.sldflp.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IStructuralMemberFeatureData.LocateProfilePoint`
