---
type: property
interface: IAnnotation
member: Owner
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions]
readonly: false
---

# IAnnotation.Owner

Gets the owner of this annotation.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Object Owner {get; set;}
```

## Return Value

Object for the view, sheet, or model document

## Remarks

Use IAnnotation::OwnerType to determine if the annotation is located on a drawing view, drawing sheet, drawing template, assembly, or part.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13
