---
type: method
interface: ISaveBodyFeatureData
member: GetSaveBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, file-io, geometry]
---

# ISaveBodyFeatureData.GetSaveBodies

Gets the save bodies in this Save Bodies feature.

## Signature

```csharp
void GetSaveBodies(out System.Object Bodies, out System.Object FilePaths, out System.Object Flags)
```

## Parameters

- `Bodies` (System.Object): Array of save bodies
- `FilePaths` (System.Object): Array of paths and filenames for the part documents of Bodies
- `Flags` (System.Object): Array of booleans indicating whether each corresponding save body is consumed; true if removed from the original part, false if not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISaveBodyFeatureData.GetSaveBodiesCount`
- `ISaveBodyFeatureData.AddSaveBodies`
- `ISaveBodyFeatureData.RemoveSaveBodies`
