---
type: method
interface: IMate2
member: GetUseMisalignedDeviationDocumentProperty
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IMate2.GetUseMisalignedDeviationDocumentProperty

Gets whether to use the document property value for the maximum misalignment deviation of the misaligned concentric mate.

## Signature

```csharp
System.Boolean GetUseMisalignedDeviationDocumentProperty()
```

## Return Value

True to use the document property value for maximum misalignment deviation, false to not

## Remarks

If this method returns false, then the maximum deviation used is returned by IMate2::GetMaximumMisalignedDeviation.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IMate2.SetUseMisalignedDeviationDocumentProperty`
