---
type: method
interface: IDimXpertFeature
member: SetCombineAnnotation
returns: System.Int32
docset: swdimxpert
deprecated: false
since_version: 2018 SP0
categories: [dimensions, features]
---

# IDimXpertFeature.SetCombineAnnotation

Sets whether the pre-selected annotation is a combined annotation.

## Signature

```csharp
System.Int32 SetCombineAnnotation(System.Boolean Combine)
```

## Parameters

- `Combine` (System.Boolean): True to combine the annotation, false to not

## Return Value

Result code as defined in swDimXpertCombineAnnotation_e

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IDimXpertFeature.IsCombinedAnnotation`
