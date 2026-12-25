---
type: property
interface: ISketchManager
member: AutoInference
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [sketches]
readonly: false
---

# ISketchManager.AutoInference

Obsolete. Superseded by ISldWorks::GetUserPreferenceToggle or ISldWorks::SetUserPreferenceToggle and swUserPreferenceToggle_e.swSketchInference.

## Signature

```csharp
System.Boolean AutoInference {get; set;}
```

## Return Value

True if automatic inteferencing is on, false if off

## Remarks

Inferencing mode can be seen when creating a sketch segment and your cursor moves past another sketch enitity. If inferencing is turned on, you see a dashed line from your current cursor position to the inferenced position on the existing sketch entity.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ISketchManager.InferenceMode`
