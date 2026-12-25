---
type: method
interface: IPMIDimensionData
member: GetDimensionItemAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIDimensionData.GetDimensionItemAtIndex

Gets the PMI dimension item at the specified index.

## Signature

```csharp
System.Object GetDimensionItemAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Zero-based index of the dimension item to get

## Return Value

IPMIDimensionItem

## Remarks

Use IPMIDimensionData::GetDimensionItemCount to set Index.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
