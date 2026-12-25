---
type: property
interface: ILibraryFormToolFeatureData
member: FormToolPath
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
readonly: false
---

# ILibraryFormToolFeatureData.FormToolPath

Gets or sets the pathname of this forming tool's part in the Design Library.

## Signature

```csharp
System.String FormToolPath {get; set;}
```

## Return Value

Design library forming tool part pathname

## Remarks

When LibraryFormToolFeatureData is modified and this property changes to another forming tool, then the forming tool feature name changes to reflect the new forming tool name.

## Availability

SOLIDWORKS 2025 SP2 and later

## Examples

- [ILibraryFormToolFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILibraryFormToolFeatureData.html)
