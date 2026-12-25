---
type: method
interface: IAssemblyDoc
member: InsertImportedComponent
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, core, file-io, ui]
---

# IAssemblyDoc.InsertImportedComponent

Inserts a third-party native CAD part or assembly into the current configuration of this assembly.

## Signature

```csharp
System.Int32 InsertImportedComponent(System.String FileName, System.Double X, System.Double Y, System.Double Z, out System.Object CompInserted)
```

## Parameters

- `FileName` (System.String): Full path name of the third-party native CAD file to insert
- `X` (System.Double): X-coordinate of the component center
- `Y` (System.Double): Y-coordinate of the component center
- `Z` (System.Double): Z-coordinate of the component center
- `CompInserted` (System.Object): IComponent2; null or Nothing if unsuccessful

## Return Value

Error code as defined in sw3DInterconnectImportErrors_e

## Remarks

To successfully use this method, you must first turn on 3D Interconnect by either:
- Setting Tools > Options > System Options > Import > Enable 3D Interconnect

- or -

- Calling ISldWorks::SetUserPreferenceToggle(swUserPreferenceToggle_e.swMultiCAD_Enable3DInterconnect, True)

To edit the imported assembly, save the SOLIDWORKS assembly and then use IFeature::GetImportedFeatureParameters and IFeature::SetImportedFeatureParameters.

See the IImport3DInterconnectData Remarks.

If 3D Interconnect is turned off, use IAssemblyDoc::AddComponent5 instead of this method.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `ISldWorks.LoadFile4`
- `IPartDoc.InsertImportedFeature`
