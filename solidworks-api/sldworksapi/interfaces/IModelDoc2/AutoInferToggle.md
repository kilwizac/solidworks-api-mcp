---
type: method
interface: IModelDoc2
member: AutoInferToggle
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.AutoInferToggle

Obsolete. Superseded by ISketchManager::AutoInference.

## Signature

```csharp
void AutoInferToggle()
```

## Remarks

Inferencing mode can be seen when creating a sketch segment and you mouse moves past another sketch item. If inferencing is turned on, you see a dashed line from the current cursor position to the inferenced position on the existing sketch entity.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.SetInferenceMode`
- `IModelDoc2.GetInferenceMode`
