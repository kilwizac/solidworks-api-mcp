---
type: method
interface: ILibraryFormToolFeatureData
member: OverrideDocumentSettings
returns: void
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
---

# ILibraryFormToolFeatureData.OverrideDocumentSettings

Specifies the flat pattern visibility options for this forming tool feature.

## Signature

```csharp
void OverrideDocumentSettings(System.Boolean OverrideSettings, System.Boolean ShowPunch, System.Boolean ShowProfile, System.Boolean ShowCenter)
```

## Parameters

- `OverrideSettings` (System.Boolean): True to override the options set in Tools > Options > Document Properties > Sheet Metal, false to not (see Remarks)
- `ShowPunch` (System.Boolean): True to display the cut of this forming tool when the part is flattened, false to not (see Remarks)
- `ShowProfile` (System.Boolean): True to display the placement sketch of this forming tool when the part is flattened, false to not (see Remarks)
- `ShowCenter` (System.Boolean): True to display the center mark where this forming tool is located in the flat pattern, false to not (see Remarks)

## Remarks

ShowPunch, ShowProfile, and ShowCenter are valid only if OverrideSettings is set to true.

## Availability

SOLIDWORKS 2025 SP2 and later

## Examples

- [ILibraryFormToolFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILibraryFormToolFeatureData.html)

## See Also

- `ILibraryFormToolFeatureData.OverrideSettings`
- `ILibraryFormToolFeatureData.ShowCenter`
- `ILibraryFormToolFeatureData.ShowProfile`
- `ILibraryFormToolFeatureData.ShowPunch`
