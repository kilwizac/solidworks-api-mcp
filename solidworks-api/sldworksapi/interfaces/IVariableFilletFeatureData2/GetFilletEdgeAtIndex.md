---
type: method
interface: IVariableFilletFeatureData2
member: GetFilletEdgeAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [features, geometry]
---

# IVariableFilletFeatureData2.GetFilletEdgeAtIndex

Gets the fillet edge at the specified index.

## Signature

```csharp
System.Object GetFilletEdgeAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Zero-based index of the fillet edge

## Return Value

Fillet edge

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2000 SP0 and later

## Examples

- [IVariableFilletFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IVariableFilletFeatureData2.html)

## See Also

- `IVariableFilletFeatureData2.IGetFilletEdgeAtIndex`
- `IVariableFilletFeatureData2.FilletEdgeCount`
- `IVariableFilletFeatureData2.GetConicRhoOrRadius`
- `IVariableFilletFeatureData2.GetConicRhoOrRadius2`
- `IVariableFilletFeatureData2.SetConicRhoOrRadius`
