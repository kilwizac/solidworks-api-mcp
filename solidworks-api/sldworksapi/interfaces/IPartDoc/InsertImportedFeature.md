---
type: method
interface: IPartDoc
member: InsertImportedFeature
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [core, features, file-io, parts, ui]
---

# IPartDoc.InsertImportedFeature

Inserts a third-party native CAD file into this part.

## Signature

```csharp
System.Object InsertImportedFeature(System.String FileName, out System.Int32 Errors)
```

## Parameters

- `FileName` (System.String): Full path name of the third-party native CAD file to insert
- `Errors` (System.Int32): Error code as defined in swFileLoadError_e

## Return Value

IFeature if successful; null or Nothing otherwise

## Remarks

To successfully use this method, you must first turn on 3D Interconnect by either:
- Setting Tools > Options > System Options > Import > Enable 3D Interconnect

- or -

- Calling ISldWorks::SetUserPreferenceToggle(swUserPreferenceToggle_e.swMultiCAD_Enable3DInterconnect, True)

The feature is imported and positioned relative to the origin using coordinates of the imported file. To edit the feature, use IFeature::GetImportedFeatureParameters and IFeature::SetImportedFeatureParameters.

See the IImport3DInterconnectData Remarks.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `ISldWorks.LoadFile4`
- `IAssemblyDoc.InsertImportedComponent`
