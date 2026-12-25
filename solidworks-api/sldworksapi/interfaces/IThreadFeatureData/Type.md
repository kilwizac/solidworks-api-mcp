---
type: property
interface: IThreadFeatureData
member: Type
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.Type

Gets or sets the thread profile of this thread feature.

## Signature

```csharp
System.String Type {get; set;}
```

## Return Value

Thread profile (see Remarks)

## Remarks

This property corresponds to a Type in the Thread PropertyManager.

Types are defined in *.sldlfp files. You can specify this property with or without the sldlfp extension and path. If you specify this property without:
- a path, SOLIDWORKS searches for the file in the folder specified by Tools > Options > System Options > File Locations > Show folders for Thread Profiles.
- an extension, SOLIDWORKS assumes the extension is sldlfp.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)

## See Also

- `IThreadFeatureData.Size`
