---
type: property
interface: ISldWorks
member: ShadedEdgeThickness
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [core, documents, geometry, ui]
readonly: false
---

# ISldWorks.ShadedEdgeThickness

Gets or sets the edge thickness when the display style is "Shaded with Edges".

## Signature

```csharp
System.Int32 ShadedEdgeThickness {get; set;}
```

## Return Value

Edge thickness

## Remarks

This property is valid only when the Render system is turned on. To turn on the Render system, select Tools > Options > System Options > Performance > Enhanced graphics performance (requires SOLIDWORKS restart).

The set value of this property cannot exceed 6.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
