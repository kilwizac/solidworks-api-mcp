---
type: method
interface: IFeature
member: AddPropertyExtension
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IFeature.AddPropertyExtension

Adds a property extension to this feature.

## Signature

```csharp
System.Int32 AddPropertyExtension(System.Object PropertyExtension)
```

## Parameters

- `PropertyExtension` (System.Object): Value of the property extension to add to this feature

## Return Value

1 if the property extension is added to the feature, -1 if not

## Remarks

This method does not support adding multiple property extensions to the same feature.

To use this method:
1. Declare the variable.
2. Assign the variable a value: float, integer, or string.
3. Call this method to add the value to the feature.

NOTE: SOLIDWORKS recommends that you use the IAttribute, IAttributeDef, or IParameter interfaces instead of this method. These interfaces provide more flexibility.

## See Also

- `IFeature.GetPropertyExtension`
- `IFeature.ResetPropertyExtension`
