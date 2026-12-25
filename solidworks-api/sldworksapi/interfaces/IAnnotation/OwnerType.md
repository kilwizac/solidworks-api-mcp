---
type: property
interface: IAnnotation
member: OwnerType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
readonly: false
---

# IAnnotation.OwnerType

Gets the type of owner of this annotation.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 OwnerType {get; set;}
```

## Return Value

Type of owner of this annotation as defined in swAnnotationOwner_e

## Remarks

Use this property to determine if an annotation is located on drawing view, drawing sheet, drawing template, assembly, or part. Use IAnnotation::Owner to gain access to the owner of the annotation.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13
