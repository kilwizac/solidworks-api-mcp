---
type: method
interface: IImportDxfDwgData
member: GetImportLayerToSheetFormat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
---

# IImportDxfDwgData.GetImportLayerToSheetFormat

Gets whether the specified visible layer is imported to the drawing sheet or sheet format.

## Signature

```csharp
System.Boolean GetImportLayerToSheetFormat(System.String Layer)
```

## Parameters

- `Layer` (System.String): Name of the layer

## Return Value

True to import the specified visible layer to the sheet format, false to import it to the drawing sheet

## Remarks

This method only supports importing to a drawing; it does not support importing to a part sketch.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IImportDxfDwgData.GetImportLayerVisibility`
- `IImportDxfDwgData.SetImportLayerToSheetFormat`
- `IImportDxfDwgData.SetImportLayerVisibility`
- `IImportDxfDwgData.ImportMethod`
