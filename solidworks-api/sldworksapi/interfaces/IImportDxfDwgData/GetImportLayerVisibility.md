---
type: method
interface: IImportDxfDwgData
member: GetImportLayerVisibility
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
---

# IImportDxfDwgData.GetImportLayerVisibility

Gets whether the specified layer is imported hidden or visible.

## Signature

```csharp
System.Int32 GetImportLayerVisibility(System.String Layer)
```

## Parameters

- `Layer` (System.String): Name of the layer

## Return Value

Visibility state as defined in swImportDxfDwg_LayerVisibility_e

## Remarks

This method only supports importing to a drawing; it does not support importing to a part sketch.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IImportDxfDwgData.GetImportLayerToSheetFormat`
- `IImportDxfDwgData.SetImportLayerToSheetFormat`
- `IImportDxfDwgData.SetImportLayerVisibility`
- `IImportDxfDwgData.ImportMethod`
