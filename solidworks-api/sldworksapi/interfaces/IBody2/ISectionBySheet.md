---
type: method
interface: IBody2
member: ISectionBySheet
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.ISectionBySheet

Sections a body using a sheet (surface) body.

## Signature

```csharp
System.Int32 ISectionBySheet(Body2 Sheet, System.Int32 NumMaxSections, ref Body2 SectionedBodies)
```

## Parameters

- `Sheet` (Body2): Pointer to the sheet body used to perform the section
- `NumMaxSections` (System.Int32): Maximum number of sections to create
- `SectionedBodies` (Body2): Pointer to an array of bodies created during the section operation

## Return Value

Number of bodies created during the operation

## Remarks

Before using this method, make a copy of the body because the sheet body becomes invalid after using this method. COM applications should release all bodies after calling this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
