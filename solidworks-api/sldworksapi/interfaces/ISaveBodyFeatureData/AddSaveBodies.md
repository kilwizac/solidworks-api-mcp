---
type: method
interface: ISaveBodyFeatureData
member: AddSaveBodies
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, file-io, geometry]
---

# ISaveBodyFeatureData.AddSaveBodies

Adds the specified bodies to the Save Bodies feature and saves them as part documents on disk.

## Signature

```csharp
System.Boolean AddSaveBodies(System.Object Bodies, System.Object FilePaths)
```

## Parameters

- `Bodies` (System.Object): Array of bodies to add to the Save Bodies feature
- `FilePaths` (System.Object): Array of path and filenames of part documents to which to save Bodies

## Return Value

True if the bodies are added to the Save Bodies feature and saved as part documents on disk, false if not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISaveBodyFeatureData.GetSaveBodies`
- `ISaveBodyFeatureData.RemoveSaveBodies`
