---
type: interface
interface: IDimXpertGtol
docset: swdimxpert
deprecated: false
since_version: 2018 SP0
categories: [documents]
---

# IDimXpertGtol

Allows you to access a DimXpert Gtol annotation.

## Remarks

IDimXpertAnnotation is the parent class of IDimXpertGtol. To access an existing Gtol, call:
1. IDimXpertAnnotation::GetDisplayEntity to get the SOLIDWORKS annotation object.
2. IAnnotation::GetSpecificAnnotation to get the Gtol object.

## Availability

Listed as new in SOLIDWORKS 2018 SP0 by the release notes.

## Accessors

- `IDimXpertPart.InsertGtol`
