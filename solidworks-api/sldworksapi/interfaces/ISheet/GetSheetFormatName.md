---
type: method
interface: ISheet
member: GetSheetFormatName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings]
---

# ISheet.GetSheetFormatName

Gets the name of the sheet format of this drawing sheet, as displayed in the FeatureManager design tree.

## Signature

```csharp
System.String GetSheetFormatName()
```

## Return Value

Name of the sheet format

## Remarks

If the sheet does not have a sheet format, an empty string is returned.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISheet.GetName`
- `ISheet.SetName`
- `ISheet.SetSheetFormatName`
- `ISheet.GetTemplateName`
- `ISheet.SetTemplateName`
- `ISheet.SheetFormatVisible`
