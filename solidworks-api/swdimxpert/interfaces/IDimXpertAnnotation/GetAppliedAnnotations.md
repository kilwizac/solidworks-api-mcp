---
type: method
interface: IDimXpertAnnotation
member: GetAppliedAnnotations
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [dimensions]
---

# IDimXpertAnnotation.GetAppliedAnnotations

Gets all of the annotations that reference this DimXpert annotation (datum).

## Signature

```csharp
System.Object GetAppliedAnnotations()
```

## Return Value

Array of IDimXpertAnnotations

## Remarks

Currently, this method works only for annotations of type IDimXpertDatum.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
