---
type: method
interface: IDimXpertPart
member: InsertGtol
returns: DimXpertAnnotation
docset: swdimxpert
deprecated: false
since_version: 2018 SP0
categories: [parts]
---

# IDimXpertPart.InsertGtol

Inserts the specified Gtol annotation.

## Signature

```csharp
DimXpertAnnotation InsertGtol(System.Int32 Type)
```

## Parameters

- `Type` (System.Int32): Type of Gtol to insert as defined in swDimXpertGtolType_e

## Return Value

IDimXpertAnnotation

## Remarks

Before calling this method, select the leader attachment points.

This method creates an empty Gtol symbol with a default value of 0.02 for Tolerance 1. To fill in the text and symbols, get the underlying SOLIDWORKS Gtol object and use IGtol::SetFrameSymbols2 and IGtol::SetFrameValues2 to change frame symbols and values.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
